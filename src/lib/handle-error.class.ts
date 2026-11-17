import { BadRequestException, ConflictException, Injectable, InternalServerErrorException } from "@nestjs/common";

@Injectable()
export class HandleError {

    static handleDBExceptions(error: any): never {
        console.log(error);

        switch(error.code) {
          case '23505': 
            const [field, data] = [
              error.detail.match(/^Key \((.+)\)=\((.+)\) already exists./)[1], //field
              error.detail.match(/^Key \((.+)\)=\((.+)\) already exists./)[2]  //data
            ];
            throw new BadRequestException(`No se ha podido realizar la inserción - Dato ${field} duplicado: ${data}`);
          case '22P02': 
            throw new BadRequestException(`No se ha podido realizar la inserción - Valor incorrecto en campo tipo enum`);
          default:
            throw new InternalServerErrorException(`Something went wrong. Please review logs' server`);
        }
      }

}