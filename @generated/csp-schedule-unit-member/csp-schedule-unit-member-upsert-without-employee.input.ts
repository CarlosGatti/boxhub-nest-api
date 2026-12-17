import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberUpdateWithoutEmployeeInput } from './csp-schedule-unit-member-update-without-employee.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateWithoutEmployeeInput } from './csp-schedule-unit-member-create-without-employee.input';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';

@InputType()
export class CspScheduleUnitMemberUpsertWithoutEmployeeInput {

    @Field(() => CspScheduleUnitMemberUpdateWithoutEmployeeInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateWithoutEmployeeInput)
    update!: CspScheduleUnitMemberUpdateWithoutEmployeeInput;

    @Field(() => CspScheduleUnitMemberCreateWithoutEmployeeInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateWithoutEmployeeInput)
    create!: CspScheduleUnitMemberCreateWithoutEmployeeInput;

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    where?: CspScheduleUnitMemberWhereInput;
}
