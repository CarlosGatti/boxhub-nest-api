import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleReplacementUpdateInput } from './csp-schedule-replacement-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleReplacementArgs {

    @Field(() => CspScheduleReplacementUpdateInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateInput)
    data!: CspScheduleReplacementUpdateInput;

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;
}
