import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchWhereInput } from './csp-schedule-import-batch-where.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchOrderByWithRelationInput } from './csp-schedule-import-batch-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleImportBatchScalarFieldEnum } from './csp-schedule-import-batch-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleImportBatchOrThrowArgs {

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    @Type(() => CspScheduleImportBatchWhereInput)
    where?: CspScheduleImportBatchWhereInput;

    @Field(() => [CspScheduleImportBatchOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleImportBatchOrderByWithRelationInput>;

    @Field(() => CspScheduleImportBatchWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleImportBatchScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleImportBatchScalarFieldEnum>;
}
