import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDisplaySessionCountAggregate } from './csp-display-session-count-aggregate.output';
import { CspDisplaySessionMinAggregate } from './csp-display-session-min-aggregate.output';
import { CspDisplaySessionMaxAggregate } from './csp-display-session-max-aggregate.output';

@ObjectType()
export class CspDisplaySessionGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    profileId!: string;

    @Field(() => String, {nullable:false})
    tokenHash!: string;

    @Field(() => Date, {nullable:false})
    expiresAt!: Date | string;

    @Field(() => Date, {nullable:true})
    revokedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    lastSyncAt?: Date | string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => CspDisplaySessionCountAggregate, {nullable:true})
    _count?: CspDisplaySessionCountAggregate;

    @Field(() => CspDisplaySessionMinAggregate, {nullable:true})
    _min?: CspDisplaySessionMinAggregate;

    @Field(() => CspDisplaySessionMaxAggregate, {nullable:true})
    _max?: CspDisplaySessionMaxAggregate;
}
