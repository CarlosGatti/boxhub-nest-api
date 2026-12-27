import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentScalarWhereInput } from './csp-housing-assignment-scalar-where.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentUpdateManyMutationInput } from './csp-housing-assignment-update-many-mutation.input';

@InputType()
export class CspHousingAssignmentUpdateManyWithWhereWithoutVerifiedByInput {

    @Field(() => CspHousingAssignmentScalarWhereInput, {nullable:false})
    @Type(() => CspHousingAssignmentScalarWhereInput)
    where!: CspHousingAssignmentScalarWhereInput;

    @Field(() => CspHousingAssignmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingAssignmentUpdateManyMutationInput)
    data!: CspHousingAssignmentUpdateManyMutationInput;
}
