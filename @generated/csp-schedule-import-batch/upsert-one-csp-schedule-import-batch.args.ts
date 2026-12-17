import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchCreateInput } from './csp-schedule-import-batch-create.input';
import { CspScheduleImportBatchUpdateInput } from './csp-schedule-import-batch-update.input';

@ArgsType()
export class UpsertOneCspScheduleImportBatchArgs {

    @Field(() => CspScheduleImportBatchWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleImportBatchCreateInput, {nullable:false})
    @Type(() => CspScheduleImportBatchCreateInput)
    create!: CspScheduleImportBatchCreateInput;

    @Field(() => CspScheduleImportBatchUpdateInput, {nullable:false})
    @Type(() => CspScheduleImportBatchUpdateInput)
    update!: CspScheduleImportBatchUpdateInput;
}
