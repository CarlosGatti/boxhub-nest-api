import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';

@InputType()
export class CspPorterPositionRelationFilter {

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    is?: CspPorterPositionWhereInput;

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    isNot?: CspPorterPositionWhereInput;
}
