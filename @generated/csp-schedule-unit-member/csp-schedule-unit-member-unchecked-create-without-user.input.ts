import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitRole } from '../prisma/csp-schedule-unit-role.enum';

@InputType()
export class CspScheduleUnitMemberUncheckedCreateWithoutUserInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => CspScheduleUnitRole, {nullable:false})
    role!: keyof typeof CspScheduleUnitRole;

    @Field(() => String, {nullable:true})
    employeeId?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
