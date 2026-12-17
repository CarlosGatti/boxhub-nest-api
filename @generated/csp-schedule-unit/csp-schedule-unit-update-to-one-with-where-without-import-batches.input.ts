import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutImportBatchesInput } from './csp-schedule-unit-update-without-import-batches.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutImportBatchesInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutImportBatchesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutImportBatchesInput)
    data!: CspScheduleUnitUpdateWithoutImportBatchesInput;
}
