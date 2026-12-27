import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspPorterCalendarException } from '../csp-porter-calendar-exception/csp-porter-calendar-exception.model';
import { CspPorterWorkCalendarCount } from './csp-porter-work-calendar-count.output';

@ObjectType()
export class CspPorterWorkCalendar {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:false})
    timezone!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    configuredWorkdays!: any;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => [CspPorterCalendarException], {nullable:true})
    exceptions?: Array<CspPorterCalendarException>;

    @Field(() => CspPorterWorkCalendarCount, {nullable:false})
    _count?: CspPorterWorkCalendarCount;
}
