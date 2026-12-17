import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';

@ObjectType()
export class CspScheduleImportBatch {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    fileSha256!: string;

    @Field(() => String, {nullable:false})
    status!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    report!: any | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:true})
    appliedAt!: Date | null;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;
}
