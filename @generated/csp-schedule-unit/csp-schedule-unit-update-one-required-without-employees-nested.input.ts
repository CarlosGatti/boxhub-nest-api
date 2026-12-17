import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutEmployeesInput } from './csp-schedule-unit-create-without-employees.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutEmployeesInput } from './csp-schedule-unit-create-or-connect-without-employees.input';
import { CspScheduleUnitUpsertWithoutEmployeesInput } from './csp-schedule-unit-upsert-without-employees.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutEmployeesInput } from './csp-schedule-unit-update-to-one-with-where-without-employees.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutEmployeesNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutEmployeesInput)
    create?: CspScheduleUnitCreateWithoutEmployeesInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutEmployeesInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutEmployeesInput;

    @Field(() => CspScheduleUnitUpsertWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutEmployeesInput)
    upsert?: CspScheduleUnitUpsertWithoutEmployeesInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutEmployeesInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutEmployeesInput;
}
