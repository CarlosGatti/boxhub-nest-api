import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchUpdateInput } from './csp-schedule-import-batch-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleImportBatchArgs {

    @Field(() => CspScheduleImportBatchUpdateInput, {nullable:false})
    @Type(() => CspScheduleImportBatchUpdateInput)
    data!: CspScheduleImportBatchUpdateInput;

    @Field(() => CspScheduleImportBatchWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>;
}
