import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestScalarWhereInput } from './csp-shift-handoff-request-scalar-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestUpdateManyMutationInput } from './csp-shift-handoff-request-update-many-mutation.input';

@InputType()
export class CspShiftHandoffRequestUpdateManyWithWhereWithoutRequestInput {

    @Field(() => CspShiftHandoffRequestScalarWhereInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestScalarWhereInput)
    where!: CspShiftHandoffRequestScalarWhereInput;

    @Field(() => CspShiftHandoffRequestUpdateManyMutationInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestUpdateManyMutationInput)
    data!: CspShiftHandoffRequestUpdateManyMutationInput;
}
