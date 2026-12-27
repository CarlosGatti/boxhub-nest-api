import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';

@InputType()
export class CspDisplayProfileListRelationFilter {

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    every?: CspDisplayProfileWhereInput;

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    some?: CspDisplayProfileWhereInput;

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    none?: CspDisplayProfileWhereInput;
}
