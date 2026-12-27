import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventScalarWhereInput } from './csp-porter-assignment-event-scalar-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventUpdateManyMutationInput } from './csp-porter-assignment-event-update-many-mutation.input';

@InputType()
export class CspPorterAssignmentEventUpdateManyWithWhereWithoutAssignmentInput {

    @Field(() => CspPorterAssignmentEventScalarWhereInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventScalarWhereInput)
    where!: CspPorterAssignmentEventScalarWhereInput;

    @Field(() => CspPorterAssignmentEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventUpdateManyMutationInput)
    data!: CspPorterAssignmentEventUpdateManyMutationInput;
}
