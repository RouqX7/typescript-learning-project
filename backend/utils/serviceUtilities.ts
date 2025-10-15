import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { DBResponse, PageInfo, ResponseCode } from '../types/types';

export const validateApiQuery = ({requiredQuery, req, res, next}:{requiredQuery: string[]; req: Request, res: Response, next: NextFunction}): void => {
    try{
        const missingQuery = requiredQuery.filter((query) => !req.query[query] && req.query[query] !== "");
        for(const query of missingQuery){
            res.status(400).json({
                status:400,
                success:false,
                message:`Missing query parameter: ${query}`
            });
            return;
        }
        next();
    }catch(error){
        res.status(400).json({
            status:400,
            success:false,
            error: (error as Error).message
        });
    }
}

export const validateApiBody = ({requiredBody, req, res, next}: {
    requiredBody: string[]; 
    req: Request; 
    res: Response; 
    next: NextFunction
  }): void => {
    try {
      if (!req.body || typeof req.body !== 'object') {
        res.status(400).json({
          status: 400,
          success: false,
          message: 'Missing body'
        });
        return;
      }
  
      const missingBody = requiredBody.filter((body) => 
        req.body[body] === undefined || req.body[body] === null
      );
      
      if (missingBody.length > 0) {
        res.status(400).json({
          status: 400,
          success: false,
          message: `Missing body parameter: ${missingBody[0]}`
        });
        return;
      }
  
      next();
    } catch (error) {
      res.status(400).json({
        status: 400,
        success: false,
        error: (error as Error).message
      });
    }
  }

export const successResponse = <T>({res, data,pageInfo, message}:{res: Response, data?: (T|T[]),  message?: string, pageInfo?: PageInfo}) => {
    return res.json({
        status:200,
        success:true,
        message: message ?? '',
        pageInfo,
        data
    });
}

export const errorResponse = ({res, error, code}:{res: Response, error: Error, code?: ResponseCode}) => {
    return res.status(code ?? 400).json({
        status:code ?? 400,
        success:false,
        error: error.message
    });
};

export const serviceValidators = async <T, R>({
    data,
    message,
    errorMessage,
    schema,
    next
}: {
    data?: T | undefined;
    message: string;
    errorMessage?: string;
    schema?: z.ZodType<T>;
    next: (data?: T | undefined) => Promise<R>;
}): Promise<DBResponse<R>> => {
    try {
        let validatedData = data;
        if (schema && data) {
            validatedData = schema.parse(data);
        }
        const result = await next(validatedData);
        return {
            success: true,
            message,
            status: 200,
            data: result
        };
	} catch (error) {
		let message: string;
		if (error instanceof z.ZodError) {
			message = error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
		} else if (error instanceof Error) {
			message = error.message;
		} else {
			message = String(error);
		}
            
        return {
            success: false,
            message: errorMessage || message,
            status: 400,
            data: null
        };
    }
};
