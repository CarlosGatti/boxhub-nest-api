import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspCoverageRuleCountAggregate } from './csp-coverage-rule-count-aggregate.output';
import { CspCoverageRuleAvgAggregate } from './csp-coverage-rule-avg-aggregate.output';
import { CspCoverageRuleSumAggregate } from './csp-coverage-rule-sum-aggregate.output';
import { CspCoverageRuleMinAggregate } from './csp-coverage-rule-min-aggregate.output';
import { CspCoverageRuleMaxAggregate } from './csp-coverage-rule-max-aggregate.output';

@ObjectType()
export class CspCoverageRuleGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    postId!: string;

    @Field(() => String, {nullable:false})
    shiftTemplateId!: string;

    @Field(() => Int, {nullable:true})
    weekday?: number;

    @Field(() => Int, {nullable:false})
    requiredCount!: number;

    @Field(() => Date, {nullable:false})
    effectiveFrom!: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveTo?: Date | string;

    @Field(() => Boolean, {nullable:false})
    needsReview!: boolean;

    @Field(() => Int, {nullable:false})
    version!: number;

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
