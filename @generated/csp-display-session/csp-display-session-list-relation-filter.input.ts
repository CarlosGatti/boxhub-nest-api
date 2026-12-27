import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplaySessionWhereInput } from './csp-display-session-where.input';

@InputType()
export class CspDisplaySessionListRelationFilter {

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    every?: CspDisplaySessionWhereInput;

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    some?: CspDisplaySessionWhereInput;

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    none?: CspDisplaySessionWhereInput;
}
