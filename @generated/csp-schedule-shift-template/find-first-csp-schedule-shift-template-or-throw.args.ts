import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateOrderByWithRelationInput } from './csp-schedule-shift-template-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleShiftTemplateScalarFieldEnum } from './csp-schedule-shift-template-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleShiftTemplateOrThrowArgs {

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;

    @Field(() => [CspScheduleShiftTemplateOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleShiftTemplateOrderByWithRelationInput>;

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleShiftTemplateScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleShiftTemplateScalarFieldEnum>;
}
