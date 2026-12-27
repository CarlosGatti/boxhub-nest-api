import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';

@InputType()
export class CspPorterAssignmentNullableRelationFilter {

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    is?: CspPorterAssignmentWhereInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    isNot?: CspPorterAssignmentWhereInput;
}
