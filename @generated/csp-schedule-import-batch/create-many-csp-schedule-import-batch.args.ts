import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchCreateManyInput } from './csp-schedule-import-batch-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleImportBatchArgs {

    @Field(() => [CspScheduleImportBatchCreateManyInput], {nullable:false})
    @Type(() => CspScheduleImportBatchCreateManyInput)
    data!: Array<CspScheduleImportBatchCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
