import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutEmployeesInput } from './csp-schedule-unit-create-without-employees.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutEmployeesInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutEmployeesInput)
    create!: CspScheduleUnitCreateWithoutEmployeesInput;
}
