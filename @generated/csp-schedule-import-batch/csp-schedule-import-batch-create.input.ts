import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleUnitCreateNestedOneWithoutImportBatchesInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-import-batches.input';

@InputType()
export class CspScheduleImportBatchCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    fileSha256!: string;

    @Field(() => String, {nullable:false})
    status!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    report?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    appliedAt?: Date | string;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutImportBatchesInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutImportBatchesInput;
}
