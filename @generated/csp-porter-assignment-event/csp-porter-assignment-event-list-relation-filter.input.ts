import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventWhereInput } from './csp-porter-assignment-event-where.input';

@InputType()
export class CspPorterAssignmentEventListRelationFilter {

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    every?: CspPorterAssignmentEventWhereInput;

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    some?: CspPorterAssignmentEventWhereInput;

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    none?: CspPorterAssignmentEventWhereInput;
}
