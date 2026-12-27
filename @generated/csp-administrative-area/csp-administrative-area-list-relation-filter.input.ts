import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';

@InputType()
export class CspAdministrativeAreaListRelationFilter {

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    every?: CspAdministrativeAreaWhereInput;

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    some?: CspAdministrativeAreaWhereInput;

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    none?: CspAdministrativeAreaWhereInput;
}
