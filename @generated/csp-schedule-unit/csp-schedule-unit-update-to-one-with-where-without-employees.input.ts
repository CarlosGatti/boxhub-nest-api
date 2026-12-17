import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutEmployeesInput } from './csp-schedule-unit-update-without-employees.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutEmployeesInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutEmployeesInput)
    data!: CspScheduleUnitUpdateWithoutEmployeesInput;
}
