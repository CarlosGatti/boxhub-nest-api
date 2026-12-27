import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffScalarWhereInput } from './csp-shift-handoff-scalar-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffUpdateManyMutationInput } from './csp-shift-handoff-update-many-mutation.input';

@InputType()
export class CspShiftHandoffUpdateManyWithWhereWithoutAcknowledgedByInput {

    @Field(() => CspShiftHandoffScalarWhereInput, {nullable:false})
    @Type(() => CspShiftHandoffScalarWhereInput)
    where!: CspShiftHandoffScalarWhereInput;

    @Field(() => CspShiftHandoffUpdateManyMutationInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateManyMutationInput)
    data!: CspShiftHandoffUpdateManyMutationInput;
}
