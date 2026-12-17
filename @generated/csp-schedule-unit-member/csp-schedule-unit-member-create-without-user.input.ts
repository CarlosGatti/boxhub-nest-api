import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitRole } from '../prisma/csp-schedule-unit-role.enum';
import { CspScheduleUnitCreateNestedOneWithoutMembersInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-members.input';
import { CspScheduleEmployeeCreateNestedOneWithoutMemberInput } from '../csp-schedule-employee/csp-schedule-employee-create-nested-one-without-member.input';

@InputType()
export class CspScheduleUnitMemberCreateWithoutUserInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspScheduleUnitRole, {nullable:false})
    role!: keyof typeof CspScheduleUnitRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutMembersInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutMembersInput;

    @Field(() => CspScheduleEmployeeCreateNestedOneWithoutMemberInput, {nullable:true})
    employee?: CspScheduleEmployeeCreateNestedOneWithoutMemberInput;
}
