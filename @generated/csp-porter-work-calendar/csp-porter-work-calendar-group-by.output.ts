import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspPorterWorkCalendarCountAggregate } from './csp-porter-work-calendar-count-aggregate.output';
import { CspPorterWorkCalendarMinAggregate } from './csp-porter-work-calendar-min-aggregate.output';
import { CspPorterWorkCalendarMaxAggregate } from './csp-porter-work-calendar-max-aggregate.output';

@ObjectType()
export class CspPorterWorkCalendarGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:false})
    timezone!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    configuredWorkdays!: any;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CspPorterWorkCalendarCountAggregate, {nullable:true})
    _count?: CspPorterWorkCalendarCountAggregate;

    @Field(() => CspPorterWorkCalendarMinAggregate, {nullable:true})
    _min?: CspPorterWorkCalendarMinAggregate;

    @Field(() => CspPorterWorkCalendarMaxAggregate, {nullable:true})
    _max?: CspPorterWorkCalendarMaxAggregate;
}
