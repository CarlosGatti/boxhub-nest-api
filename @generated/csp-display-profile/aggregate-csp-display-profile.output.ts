import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDisplayProfileCountAggregate } from './csp-display-profile-count-aggregate.output';
import { CspDisplayProfileAvgAggregate } from './csp-display-profile-avg-aggregate.output';
import { CspDisplayProfileSumAggregate } from './csp-display-profile-sum-aggregate.output';
import { CspDisplayProfileMinAggregate } from './csp-display-profile-min-aggregate.output';
import { CspDisplayProfileMaxAggregate } from './csp-display-profile-max-aggregate.output';

@ObjectType()
export class AggregateCspDisplayProfile {

    @Field(() => CspDisplayProfileCountAggregate, {nullable:true})
    _count?: CspDisplayProfileCountAggregate;

    @Field(() => CspDisplayProfileAvgAggregate, {nullable:true})
    _avg?: CspDisplayProfileAvgAggregate;

    @Field(() => CspDisplayProfileSumAggregate, {nullable:true})
    _sum?: CspDisplayProfileSumAggregate;

    @Field(() => CspDisplayProfileMinAggregate, {nullable:true})
    _min?: CspDisplayProfileMinAggregate;

    @Field(() => CspDisplayProfileMaxAggregate, {nullable:true})
    _max?: CspDisplayProfileMaxAggregate;
}
