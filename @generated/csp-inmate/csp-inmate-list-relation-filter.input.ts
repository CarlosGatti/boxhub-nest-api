import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';

@InputType()
export class CspInmateListRelationFilter {

    @Field(() => CspInmateWhereInput, {nullable:true})
    every?: CspInmateWhereInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    some?: CspInmateWhereInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    none?: CspInmateWhereInput;
}
