import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitRole } from '../prisma/csp-schedule-unit-role.enum';

@ObjectType()
export class CspScheduleUnitMemberMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    unitId?: string;

    @Field(() => Int, {nullable:true})
    userId?: number;

    @Field(() => CspScheduleUnitRole, {nullable:true})
    role?: keyof typeof CspScheduleUnitRole;

    @Field(() => String, {nullable:true})
    employeeId?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
