import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutShiftTemplatesInput } from './csp-schedule-unit-create-without-shift-templates.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutShiftTemplatesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutShiftTemplatesInput)
    create!: CspScheduleUnitCreateWithoutShiftTemplatesInput;
}
