import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDisplaySessionCountAggregate } from './csp-display-session-count-aggregate.output';
import { CspDisplaySessionMinAggregate } from './csp-display-session-min-aggregate.output';
import { CspDisplaySessionMaxAggregate } from './csp-display-session-max-aggregate.output';

@ObjectType()
export class AggregateCspDisplaySession {

    @Field(() => CspDisplaySessionCountAggregate, {nullable:true})
    _count?: CspDisplaySessionCountAggregate;

    @Field(() => CspDisplaySessionMinAggregate, {nullable:true})
    _min?: CspDisplaySessionMinAggregate;

    @Field(() => CspDisplaySessionMaxAggregate, {nullable:true})
    _max?: CspDisplaySessionMaxAggregate;
}
