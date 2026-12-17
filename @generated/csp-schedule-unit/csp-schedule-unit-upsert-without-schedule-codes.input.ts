import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutScheduleCodesInput } from './csp-schedule-unit-update-without-schedule-codes.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutScheduleCodesInput } from './csp-schedule-unit-create-without-schedule-codes.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutScheduleCodesInput {

    @Field(() => CspScheduleUnitUpdateWithoutScheduleCodesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutScheduleCodesInput)
    update!: CspScheduleUnitUpdateWithoutScheduleCodesInput;

    @Field(() => CspScheduleUnitCreateWithoutScheduleCodesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutScheduleCodesInput)
    create!: CspScheduleUnitCreateWithoutScheduleCodesInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
