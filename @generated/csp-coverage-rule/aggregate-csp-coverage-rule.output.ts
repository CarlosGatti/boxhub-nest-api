import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspCoverageRuleCountAggregate } from './csp-coverage-rule-count-aggregate.output';
import { CspCoverageRuleAvgAggregate } from './csp-coverage-rule-avg-aggregate.output';
import { CspCoverageRuleSumAggregate } from './csp-coverage-rule-sum-aggregate.output';
import { CspCoverageRuleMinAggregate } from './csp-coverage-rule-min-aggregate.output';
import { CspCoverageRuleMaxAggregate } from './csp-coverage-rule-max-aggregate.output';

@ObjectType()
export class AggregateCspCoverageRule {

    @Field(() => CspCoverageRuleCountAggregate, {nullable:true})
    _count?: CspCoverageRuleCountAggregate;

    @Field(() => CspCoverageRuleAvgAggregate, {nullable:true})
    _avg?: CspCoverageRuleAvgAggregate;

    @Field(() => CspCoverageRuleSumAggregate, {nullable:true})
    _sum?: CspCoverageRuleSumAggregate;

    @Field(() => CspCoverageRuleMinAggregate, {nullable:true})
    _min?: CspCoverageRuleMinAggregate;

    @Field(() => CspCoverageRuleMaxAggregate, {nullable:true})
    _max?: CspCoverageRuleMaxAggregate;
}
