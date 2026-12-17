import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutShiftTemplatesInput } from './csp-schedule-unit-create-without-shift-templates.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput } from './csp-schedule-unit-create-or-connect-without-shift-templates.input';
import { CspScheduleUnitUpsertWithoutShiftTemplatesInput } from './csp-schedule-unit-upsert-without-shift-templates.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutShiftTemplatesInput } from './csp-schedule-unit-update-to-one-with-where-without-shift-templates.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutShiftTemplatesNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutShiftTemplatesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutShiftTemplatesInput)
    create?: CspScheduleUnitCreateWithoutShiftTemplatesInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutShiftTemplatesInput;

    @Field(() => CspScheduleUnitUpsertWithoutShiftTemplatesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutShiftTemplatesInput)
    upsert?: CspScheduleUnitUpsertWithoutShiftTemplatesInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutShiftTemplatesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutShiftTemplatesInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutShiftTemplatesInput;
}
