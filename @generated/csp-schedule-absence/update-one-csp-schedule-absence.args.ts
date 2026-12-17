import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceUpdateInput } from './csp-schedule-absence-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleAbsenceArgs {

    @Field(() => CspScheduleAbsenceUpdateInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateInput)
    data!: CspScheduleAbsenceUpdateInput;

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;
}
