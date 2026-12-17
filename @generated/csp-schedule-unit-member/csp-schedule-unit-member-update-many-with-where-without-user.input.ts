import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberScalarWhereInput } from './csp-schedule-unit-member-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberUpdateManyMutationInput } from './csp-schedule-unit-member-update-many-mutation.input';

@InputType()
export class CspScheduleUnitMemberUpdateManyWithWhereWithoutUserInput {

    @Field(() => CspScheduleUnitMemberScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberScalarWhereInput)
    where!: CspScheduleUnitMemberScalarWhereInput;

    @Field(() => CspScheduleUnitMemberUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateManyMutationInput)
    data!: CspScheduleUnitMemberUpdateManyMutationInput;
}
