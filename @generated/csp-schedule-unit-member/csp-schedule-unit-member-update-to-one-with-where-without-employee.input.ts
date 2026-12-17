import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberUpdateWithoutEmployeeInput } from './csp-schedule-unit-member-update-without-employee.input';

@InputType()
export class CspScheduleUnitMemberUpdateToOneWithWhereWithoutEmployeeInput {

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    where?: CspScheduleUnitMemberWhereInput;

    @Field(() => CspScheduleUnitMemberUpdateWithoutEmployeeInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateWithoutEmployeeInput)
    data!: CspScheduleUnitMemberUpdateWithoutEmployeeInput;
}
