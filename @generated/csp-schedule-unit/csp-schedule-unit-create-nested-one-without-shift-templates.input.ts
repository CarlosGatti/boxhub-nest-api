import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutShiftTemplatesInput } from './csp-schedule-unit-create-without-shift-templates.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput } from './csp-schedule-unit-create-or-connect-without-shift-templates.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@InputType()
export class CspScheduleUnitCreateNestedOneWithoutShiftTemplatesInput {

    @Field(() => CspScheduleUnitCreateWithoutShiftTemplatesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutShiftTemplatesInput)
    create?: CspScheduleUnitCreateWithoutShiftTemplatesInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
