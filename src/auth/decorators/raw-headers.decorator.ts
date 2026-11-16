import { createParamDecorator, ExecutionContext } from "@nestjs/common";


export const RawHeaders = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {
        const req = ctx.switchToHttp().getRequest();
        const headers = req["rawHeaders"];

        return !data ? headers : headers[data];
    }
)

const getToken = (headers: string[] = [""]) => headers.join(", ").match(/Bearer ([a-zA-Z0-9]+\.[a-zA-Z0-9]+\.[a-zA-Z0-9]+)/)?.at(1) ?? "";