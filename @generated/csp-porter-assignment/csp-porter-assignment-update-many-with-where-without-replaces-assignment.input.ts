import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentScalarWhereInput } from './csp-porter-assignment-scalar-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateManyMutationInput } from './csp-porter-assignment-update-many-mutation.input';

@InputType()
export class CspPorterAssignmentUpdateManyWithWhereWithoutReplacesAssignmentInput {

    @Field(() => CspPorterAssignmentScalarWhereInput, {nullable:false})
    @Type(() => CspPorterAssignmentScalarWhereInput)
    where!: CspPorterAssignmentScalarWhereInput;

    @Field(() => CspPorterAssignmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateManyMutationInput)
    data!: CspPorterAssignmentUpdateManyMutationInput;
}
