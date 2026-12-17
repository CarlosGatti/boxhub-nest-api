import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutMonthsInput } from './csp-schedule-unit-update-without-months.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutMonthsInput } from './csp-schedule-unit-create-without-months.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutMonthsInput {

    @Field(() => CspScheduleUnitUpdateWithoutMonthsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutMonthsInput)
    update!: CspScheduleUnitUpdateWithoutMonthsInput;

    @Field(() => CspScheduleUnitCreateWithoutMonthsInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutMonthsInput)
    create!: CspScheduleUnitCreateWithoutMonthsInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
