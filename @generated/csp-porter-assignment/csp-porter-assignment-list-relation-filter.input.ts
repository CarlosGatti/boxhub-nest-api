import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';

@InputType()
export class CspPorterAssignmentListRelationFilter {

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    every?: CspPorterAssignmentWhereInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    some?: CspPorterAssignmentWhereInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    none?: CspPorterAssignmentWhereInput;
}
