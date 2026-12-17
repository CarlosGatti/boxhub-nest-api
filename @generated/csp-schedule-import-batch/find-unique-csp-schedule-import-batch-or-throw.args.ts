import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspScheduleImportBatchOrThrowArgs {

    @Field(() => CspScheduleImportBatchWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>;
}
