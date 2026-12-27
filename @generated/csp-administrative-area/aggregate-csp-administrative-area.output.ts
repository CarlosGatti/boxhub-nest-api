import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspAdministrativeAreaCountAggregate } from './csp-administrative-area-count-aggregate.output';
import { CspAdministrativeAreaAvgAggregate } from './csp-administrative-area-avg-aggregate.output';
import { CspAdministrativeAreaSumAggregate } from './csp-administrative-area-sum-aggregate.output';
import { CspAdministrativeAreaMinAggregate } from './csp-administrative-area-min-aggregate.output';
import { CspAdministrativeAreaMaxAggregate } from './csp-administrative-area-max-aggregate.output';

@ObjectType()
export class AggregateCspAdministrativeArea {

    @Field(() => CspAdministrativeAreaCountAggregate, {nullable:true})
    _count?: CspAdministrativeAreaCountAggregate;

    @Field(() => CspAdministrativeAreaAvgAggregate, {nullable:true})
    _avg?: CspAdministrativeAreaAvgAggregate;

    @Field(() => CspAdministrativeAreaSumAggregate, {nullable:true})
    _sum?: CspAdministrativeAreaSumAggregate;

    @Field(() => CspAdministrativeAreaMinAggregate, {nullable:true})
    _min?: CspAdministrativeAreaMinAggregate;

    @Field(() => CspAdministrativeAreaMaxAggregate, {nullable:true})
    _max?: CspAdministrativeAreaMaxAggregate;
}
