import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspAdministrativeAreaArgs {

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    where?: CspAdministrativeAreaWhereInput;
}
