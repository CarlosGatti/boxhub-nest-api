import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';

@InputType()
export class CspPorterPositionListRelationFilter {

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    every?: CspPorterPositionWhereInput;

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    some?: CspPorterPositionWhereInput;

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    none?: CspPorterPositionWhereInput;
}
