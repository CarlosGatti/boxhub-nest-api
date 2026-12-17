import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspScheduleAbsenceOrThrowArgs {

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;
}
