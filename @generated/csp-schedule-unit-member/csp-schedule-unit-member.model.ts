import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitRole } from '../prisma/csp-schedule-unit-role.enum';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { User } from '../user/user.model';
import { CspScheduleEmployee } from '../csp-schedule-employee/csp-schedule-employee.model';

@ObjectType()
export class CspScheduleUnitMember {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => CspScheduleUnitRole, {nullable:false})
    role!: keyof typeof CspScheduleUnitRole;

    @Field(() => String, {nullable:true})
    employeeId!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;

    @Field(() => User, {nullable:false})
    user?: User;

    @Field(() => CspScheduleEmployee, {nullable:true})
    employee?: CspScheduleEmployee | null;
}
