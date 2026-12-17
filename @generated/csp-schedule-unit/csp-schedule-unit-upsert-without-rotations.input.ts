import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutRotationsInput } from './csp-schedule-unit-update-without-rotations.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutRotationsInput } from './csp-schedule-unit-create-without-rotations.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutRotationsInput {

    @Field(() => CspScheduleUnitUpdateWithoutRotationsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutRotationsInput)
    update!: CspScheduleUnitUpdateWithoutRotationsInput;

    @Field(() => CspScheduleUnitCreateWithoutRotationsInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutRotationsInput)
    create!: CspScheduleUnitCreateWithoutRotationsInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
