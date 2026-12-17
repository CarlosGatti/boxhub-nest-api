import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class CspScheduleImportBatchUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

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
}
