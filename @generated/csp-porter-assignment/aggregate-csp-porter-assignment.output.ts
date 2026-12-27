import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterAssignmentCountAggregate } from './csp-porter-assignment-count-aggregate.output';
import { CspPorterAssignmentAvgAggregate } from './csp-porter-assignment-avg-aggregate.output';
import { CspPorterAssignmentSumAggregate } from './csp-porter-assignment-sum-aggregate.output';
import { CspPorterAssignmentMinAggregate } from './csp-porter-assignment-min-aggregate.output';
import { CspPorterAssignmentMaxAggregate } from './csp-porter-assignment-max-aggregate.output';

@ObjectType()
export class AggregateCspPorterAssignment {

    @Field(() => CspPorterAssignmentCountAggregate, {nullable:true})
    _count?: CspPorterAssignmentCountAggregate;

    @Field(() => CspPorterAssignmentAvgAggregate, {nullable:true})
    _avg?: CspPorterAssignmentAvgAggregate;

    @Field(() => CspPorterAssignmentSumAggregate, {nullable:true})
    _sum?: CspPorterAssignmentSumAggregate;

    @Field(() => CspPorterAssignmentMinAggregate, {nullable:true})
    _min?: CspPorterAssignmentMinAggregate;

    @Field(() => CspPorterAssignmentMaxAggregate, {nullable:true})
    _max?: CspPorterAssignmentMaxAggregate;
}
