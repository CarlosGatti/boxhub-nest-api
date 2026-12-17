import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutEmployeesInput } from './csp-schedule-unit-create-without-employees.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutEmployeesInput } from './csp-schedule-unit-create-or-connect-without-employees.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@InputType()
export class CspScheduleUnitCreateNestedOneWithoutEmployeesInput {

    @Field(() => CspScheduleUnitCreateWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutEmployeesInput)
    create?: CspScheduleUnitCreateWithoutEmployeesInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutEmployeesInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutEmployeesInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
