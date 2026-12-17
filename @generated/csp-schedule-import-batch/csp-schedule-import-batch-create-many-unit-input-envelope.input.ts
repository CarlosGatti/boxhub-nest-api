import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleImportBatchCreateManyUnitInput } from './csp-schedule-import-batch-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleImportBatchCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleImportBatchCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleImportBatchCreateManyUnitInput)
    data!: Array<CspScheduleImportBatchCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
