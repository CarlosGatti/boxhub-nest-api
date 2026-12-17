import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutRotationsInput } from './csp-schedule-unit-update-without-rotations.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutRotationsInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutRotationsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutRotationsInput)
    data!: CspScheduleUnitUpdateWithoutRotationsInput;
}
