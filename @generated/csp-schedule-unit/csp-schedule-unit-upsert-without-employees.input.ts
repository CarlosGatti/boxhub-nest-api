import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutEmployeesInput } from './csp-schedule-unit-update-without-employees.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutEmployeesInput } from './csp-schedule-unit-create-without-employees.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutEmployeesInput {

    @Field(() => CspScheduleUnitUpdateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutEmployeesInput)
    update!: CspScheduleUnitUpdateWithoutEmployeesInput;

    @Field(() => CspScheduleUnitCreateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutEmployeesInput)
    create!: CspScheduleUnitCreateWithoutEmployeesInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
